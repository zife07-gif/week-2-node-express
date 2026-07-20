require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT;

app.use(express.json());

app.use(express.static('public'));

app.get('/user/:id', (req, res) => {
  const Id = req.params.id;

  console.log(Id);
  res.send(`User profile for ID : ${Id}`);
});

app.get('/search', (req, res) => {
  const id = req. query.id;
  console.log(id);
  res.send(id);
})


app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} ${new Date()}`);
  next();
});

app.post('/user', (req, res) => {
  res.json({ echoed: req.body });
  if(!name || !email) {
    return res.status(400).json({ error: '400 for missing name or email'});
  }
});

app.post('/user/greet', (req, res) => {
  const { name, email } = req.body;
  if (!name) return res.status(400).send('name required!');
  res.json({ message: `hello, ${name}! Your ${email} is correct!` });
})

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send({error: 'Oops! Error occurred!'});
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});