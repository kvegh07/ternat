//Név: Végh Krisztián
//Osztály: SZOFT II/E
//Dátum: 2026-03-11


import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Member = sequelize.define('members', {
    teamId: { type: DataTypes.INTEGER,  allowNull: false  },
    fullName: { type: DataTypes.STRING, allowNull: false },
    position: { type: DataTypes.STRING, allowNull: false }
}, {
    timestamps: true,
    freezeTableName: true
})

export default Member
