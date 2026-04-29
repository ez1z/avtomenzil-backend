const express = require('express')
const app = express()
const port = 3000

app.use(express.json())
app.use((req, res, next) => {
    console.log(`${req.url} visited with ${req.method} at ${Date().toString()}`)
    next()
})

app.get('/', (req, res) => {
    res.send(`Server otvechayut`)
})

app.get('/about', (req, res) => {
    res.send('This is about page!')
})

app.get('/product/:name', (req, res) => {
    const productName = req.params.name
    console.log(`Product ${productName} is on sale`)
    res.send(`${productName} available`)
})

app.listen(port, () => {
    console.log(`App is live at ${port}`)
})