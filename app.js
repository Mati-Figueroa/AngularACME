// Requires
var express =require('express');
var mysql = require('mysql');

const bodyParser = require('body-parser');

const cors = require('cors');
var fileUpload = require('express-fileupload');
var app = express();

//Inicializar variables
var app= express();

app.use(fileUpload());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:false}));

//Conexión a la base de datos
const conn = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'acme'
});
//Conectar a la base de datos
conn.connect();
app.use(cors());


//Recuperar los productos desde la BD
app.get('/productos',(req,res)=>{
    const sql = 'SELECT * FROM productos';
    conn.query(sql,(err,results)=>{
        if(err) throw err;
        res.status(200).json({
            ok:true,
            productos:results
        });
    });
});

app.post('/productos', (req, res) => {
    const { productName, productCode, releaseDate, price, description, starRating, imageUrl } = req.body;


    const sql = `INSERT INTO PRODUCTOS 
                (productName, productCode, releaseDate, price, description, starRating, imageUrl) 
                VALUES (?, ?, ?, ?, ?, ?, ?)`;

    conn.query(sql, [productName, productCode, releaseDate, price, description, starRating, imageUrl], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                ok: false,
                mensaje: 'Error al insertar el producto',
                error: err
            });
        }
        res.status(201).json({
            ok: true,
            mensaje: 'Producto añadido correctamente',
            id: result.insertId 
        });
    });
});

// Obtener un producto específico por su ID
app.get('/productos/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'SELECT * FROM PRODUCTOS WHERE productId = ?';

    conn.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                ok: false,
                mensaje: 'Error al consultar el producto',
                error: err
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                ok: false,
                mensaje: 'Producto no encontrado'
            });
        }

        res.json({
            ok: true,
            producto: result[0]
        });
    });
});

app.delete('/productos/:id', (req, res) => {
    const sql = 'DELETE FROM PRODUCTOS WHERE productId = ?';
    conn.query(sql, [req.params.id], (err, result) => {
        if (err) throw err;
        res.status(200).json({
            ok: true,
            mensaje: 'Producto eliminado correctamente'
        });
    });
});

// Actualiza un producto específico en la BD
app.put('/productos/:id', (req, res) => {
    const { productName, productCode, releaseDate, price, description, starRating } = req.body;
    
    if (!productName || !price) {
        return res.status(400).json({
            ok: false,
            mensaje: 'El nombre y el precio son obligatorios'
        });
    }

    const sql = `UPDATE productos SET productName = ?, productCode = ?, releaseDate = ?, price = ?, 
                 description = ?, starRating = ? WHERE productId = ?`;
    
    const values = [productName, productCode, releaseDate, parseInt(price), description, parseInt(starRating), req.params.id];
    conn.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                ok: false,
                mensaje: 'Error al actualizar el producto',
                error: err
            });
        }
        
        res.status(200).json({
            ok: true,
            mensaje: 'Producto actualizado correctamente'
        });
    });
});

app.put('/upload/productos/:id', (req, res) => {
    const { id } = req.params;
    console.log('ID del producto:', id);
    if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).json({
            ok: false,
            mensaje: 'No se ha seleccionado ningún archivo'
        });
    }

    const file = req.files.image;
    const nombreCortado = file.name.split('.');
    const extensionArchivo = nombreCortado[nombreCortado.length - 1].toLowerCase();

    const extensionesValidas = ['png', 'jpg', 'jpeg', 'gif'];

    if (!extensionesValidas.includes(extensionArchivo)) {
        return res.status(400).json({
            ok: false,
            mensaje: 'Tipo de extensión no permitido. Solo: ' + extensionesValidas.join(', ')
        });
    }

    const nombreArchivo = `${id}-${new Date().getMilliseconds()}.${extensionArchivo}`;
    const path = `./uploads/${nombreArchivo}`;

    file.mv(path, (err) => {
        if (err) {
            return res.status(500).json({ ok: false, err });
        }

        const sql = 'UPDATE PRODUCTOS SET imageUrl = ? WHERE productId = ?';
        conn.query(sql, [nombreArchivo, id], (err, result) => {
            if (err) {
                return res.status(500).json({ ok: false, err });
            }

            res.json({
                ok: true,
                mensaje: 'Imagen actualizada y guardada',
                nombreArchivo
            });
        });
    });
});


app.get('/',(req,res)=>{
    res.status(200).json({
        ok:true,
        mensaje:'Petición realizada correctamente'
    });
});

//Escuchar peticiones
app.listen(3000,()=>{
    console.log('Server is running on port 3000: https://localhost:3000');
});