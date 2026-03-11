//Név: Végh Krisztián
//Osztály: SZOFT II/E
//Dátum: 2026-03-11


import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Team) {
    await db.Team.bulkCreate([
      { name: "Liverpool", city: "Budapest", league: "Elődöntő" },
      { name: "Fradi", city: "Pécs", league: "Liga" },
      { name: "Újpest", city: "Győr", league: "VB" },
    ]);
  }else {
    await QueryInterface.bulkInsert('teams', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('teams');
}

export { up, down }
