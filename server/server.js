// Calling Packages
import dotenv from 'dotenv';

// Packages and imports
import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';

// Routes
import routes from './routes/index.js';


import connectDB from './config/db.js';




const app = express();

dotenv.config();
// Connect to MongoDB
connectDB();


app.use(morgan('dev'));
app.use(helmet());
const allowedOrigins = [
  "https://www.softwicks.com",
  "http://localhost:5173"
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps, Postman)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // if using cookies or auth headers
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// Middlewares for error handling and logging
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Middlewares to log the current request method and URL
app.use((req, res, next) => {
    console.log("request received", req.method, req.url);
    next();
});

// Sample route
app.use('/', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});