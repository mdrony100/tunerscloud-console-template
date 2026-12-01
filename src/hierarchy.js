import { reactive } from "vue";
import { catalogue } from "./vehicle-catalogue.js";

const slug = (value) =>
  String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const tree = reactive({ makes: [], models: [], years: [], engines: [] });

export function seedTree() {
  tree.makes = [];
  tree.models = [];
  tree.years = [];
  tree.engines = [];
  for (const [make, models] of Object.entries(catalogue)) {
    const makeId = slug(make);
    tree.makes.push({ id: makeId, name: make, status: "Active", notes: "" });
    for (const [model, years] of Object.entries(models)) {
      const modelId = `${makeId}--${slug(model)}`;
      tree.models.push({ id: modelId, makeId, name: model });
      for (const [year, engines] of Object.entries(years)) {
        const yearId = `${modelId}--${slug(year)}`;
        tree.years.push({ id: yearId, makeId, modelId, name: year });
        for (const [engine, figures] of Object.entries(engines)) {
          const s1Power = figures.tunedPower;
          const s1Torque = figures.tunedTorque;
          const s2Power = s1Power + Math.round(figures.power * 0.12);
          const s2Torque = s1Torque + Math.round(figures.torque * 0.08);
          tree.engines.push({
            id: `${yearId}--${slug(engine)}`,
            makeId,
            modelId,
            yearId,
            name: engine,
            stockPower: figures.power,
            stockTorque: figures.torque,
            stage1: {
              power: s1Power,
              torque: s1Torque,
              gainPower: s1Power - figures.power,
              gainTorque: s1Torque - figures.torque,
            },
            stage2: {
              power: s2Power,
              torque: s2Torque,
              gainPower: s2Power - figures.power,
              gainTorque: s2Torque - figures.torque,
            },
            status: "Licensed",
          });
        }
      }
    }
  }
}
seedTree();

export const modelsOf = (makeId) => tree.models.filter((m) => m.makeId === makeId);
export const yearsOf = (modelId) => tree.years.filter((y) => y.modelId === modelId);
export const enginesOf = (yearId) => tree.engines.filter((e) => e.yearId === yearId);
export const makeName = (id) => tree.makes.find((m) => m.id === id)?.name ?? "";
export const modelName = (id) => tree.models.find((m) => m.id === id)?.name ?? "";
export const yearName = (id) => tree.years.find((y) => y.id === id)?.name ?? "";

export function save(level, data) {
  const list = tree[level];
  const parentId = data.id || `${data.parentId ?? ""}${slug(data.name)}`;
  const id = data.id || (data.parentId ? `${data.parentId}--${slug(data.name)}` : slug(data.name));
  const existing = list.findIndex((item) => item.id === id);
  const record = { ...data, id };
  delete record.parentId;
  if (existing >= 0) list.splice(existing, 1, record);
  else list.push(record);
  return id;
}

export function remove(level, id) {
  tree[level] = tree[level].filter((item) => item.id !== id);
  if (level === "makes") {
    tree.models = tree.models.filter((m) => m.makeId !== id);
    tree.years = tree.years.filter((y) => y.makeId !== id);
    tree.engines = tree.engines.filter((e) => e.makeId !== id);
  }
  if (level === "models") {
    tree.years = tree.years.filter((y) => y.modelId !== id);
    tree.engines = tree.engines.filter((e) => e.modelId !== id);
  }
  if (level === "years") tree.engines = tree.engines.filter((e) => e.yearId !== id);
}

export const counts = () => ({
  makes: tree.makes.length,
  models: tree.models.length,
  years: tree.years.length,
  engines: tree.engines.length,
});
