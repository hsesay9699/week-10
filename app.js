const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');

// Import the error controller
const errorController = require('./controllers/error');
// Importing the new mongoose function instead of mongoConnect.
const mongoose = require('mongoose');
const User = require('./models/user');
const app = express();

const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');


app.set('view engine', 'ejs');
app.set('views', 'views'); // Tells Express where to look for templates

app.use(bodyParser.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname, 'public')));

// Updated the dummy user middleware to use the NoSQL User class.
// We fetch the user  and instantiate a new User object 
// so we have access to our custom methods like addToCart().
app.use((req, res, next) => {
  User.findById('69a9e020ebfa1aeb05fdc023')
    .then(user => {
      req.user = user; // Mongoose automatically attaches all our custom methods to this!
      next();
    })
    .catch(err => console.log(err));
});

app.use('/admin', adminRoutes);
app.use(shopRoutes);

// Use the error controller to handle 404 requests
app.use(errorController.get404);

// Updated the database connection to use Mongoose instead of the native MongoDB driver.
// Mongoose manages the connection pool for us and simplifies database interactions.
mongoose
  .connect('mongodb+srv://hsesay9699:K8qjwenJoMsP4xMf@cluster0.2xai0cn.mongodb.net/shop?appName=Cluster0')
  .then(result => {
    User.findOne().then(user => {
      if (!user) {
        const user = new User({
          name: 'Max',
          email: 'max@test.com',
          cart: {
            items: []
          }
        });
        user.save();
      }
    });
    app.listen(3000);
    console.log('Connected via Mongoose!');
  })
  .catch(err => {
    console.log(err);
  });