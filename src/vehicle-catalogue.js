// Demo vehicle hierarchy: make -> model -> year/generation -> engine.
// power and torque are stock figures, tunedPower and tunedTorque are Stage 1.
export const catalogue = {
  BMW: {
    "3 Series (F30)": {
      "2012-2019": {
        "318d (N47 2.0d)": { power: 143, torque: 320, tunedPower: 185, tunedTorque: 400 },
        "320d (N47 2.0d)": { power: 184, torque: 380, tunedPower: 225, tunedTorque: 460 },
      },
      "2019-2024 (G20)": {
        "320d (B47 2.0d)": { power: 190, torque: 400, tunedPower: 235, tunedTorque: 480 },
        "330i (B48 2.0i)": { power: 258, torque: 400, tunedPower: 300, tunedTorque: 460 },
      },
    },
    "5 Series (G30)": {
      "2017-2023": {
        "520d (B47 2.0d)": { power: 190, torque: 400, tunedPower: 235, tunedTorque: 480 },
        "530d (B57 3.0d)": { power: 265, torque: 620, tunedPower: 320, tunedTorque: 720 },
      },
    },
  },
  "Mercedes-Benz": {
    "C-Class (W205)": {
      "2014-2021": {
        "C200d (OM626 1.6d)": { power: 136, torque: 300, tunedPower: 175, tunedTorque: 380 },
        "C250d (OM651 2.1d)": { power: 204, torque: 500, tunedPower: 250, tunedTorque: 580 },
      },
    },
    "Sprinter (W907)": {
      "2018-2024": {
        "314 CDI (OM651 2.1d)": { power: 143, torque: 330, tunedPower: 180, tunedTorque: 410 },
      },
    },
  },
  Volkswagen: {
    "Golf Mk7": {
      "2013-2020": {
        "1.6 TDI (CLH)": { power: 110, torque: 250, tunedPower: 145, tunedTorque: 320 },
        "2.0 TDI (CRB)": { power: 150, torque: 340, tunedPower: 190, tunedTorque: 420 },
      },
    },
    Amarok: {
      "2011-2022": {
        "2.0 BiTDI": { power: 180, torque: 420, tunedPower: 220, tunedTorque: 500 },
      },
    },
  },
  Toyota: {
    "Hilux (AN120)": {
      "2015-2024": {
        "2.8 D-4D (1GD)": { power: 177, torque: 450, tunedPower: 215, tunedTorque: 520 },
      },
    },
    "Land Cruiser (J150)": {
      "2009-2023": {
        "3.0 D-4D (1KD)": { power: 173, torque: 410, tunedPower: 210, tunedTorque: 480 },
      },
    },
  },
  Ford: {
    "Ranger (P375)": {
      "2011-2022": {
        "3.2 TDCi (P5AT)": { power: 147, torque: 470, tunedPower: 190, tunedTorque: 560 },
        "2.2 TDCi (P4AT)": { power: 118, torque: 385, tunedPower: 155, tunedTorque: 450 },
      },
    },
  },
};

export function flatten() {
  const rows = [];
  for (const [make, models] of Object.entries(catalogue)) {
    for (const [model, years] of Object.entries(models)) {
      for (const [year, engines] of Object.entries(years)) {
        for (const [engine, figures] of Object.entries(engines)) {
          rows.push({
            make,
            model,
            year,
            engine,
            power: figures.power,
            torque: figures.torque,
            gainPower: figures.tunedPower - figures.power,
            gainTorque: figures.tunedTorque - figures.torque,
            status: "Licensed",
          });
        }
      }
    }
  }
  return rows;
}
