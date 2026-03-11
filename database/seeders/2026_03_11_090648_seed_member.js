//Név: Végh Krisztián
//Osztály: SZOFT II/E
//Dátum: 2026-03-11


import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Member) {
    await db.Member.bulkCreate([
      { teamID: "1", fullName: "Szécsi Gergő", position: "Csatár" },
      { teamID: "2", fullName: "Dibusz Dénes", position: "Kapus" },
      { teamID: "3", fullName: "Varga Ádám", position: "Védő" },
    ]);
  }else {
    await QueryInterface.bulkInsert('members', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('members');
}

export { up, down }
