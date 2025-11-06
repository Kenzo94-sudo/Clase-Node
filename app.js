const express = require('express')
const app = express()
const port = 3000

const personal = []

app.use(express.json())

// endpoint
app.get('/', (req, res) => {
  res.send(personal)
})
// para acceder al post se usa una herramienta "POSTMAN"
app.post('/', (req, res) => {
    const nuevoPersonal = req.body
    personal.push(nuevoPersonal)
    res.send("El nuevo personal a sido creado")
})

app.put('/:dni',(req, res) => {
    const {dni} = req.params
    const encuentraPersonal = personal.findIndex((e)=> e.dni === dni)
    if (encuentraPersonal === -1) res.status(400).send("No se encontró el dato")
        const {nombre, apellido} = req.body
        personal[encuentraPersonal] = {
            ...personal[encuentraPersonal],
            nombre: nombre,
            apellido: apellido
        }

        res.status(200).send("Personal actualizado")
    const personalActualizado = req.body
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})