import express from "express";
import RebillyAPI from "rebilly-js-sdk";

const app = express();

const API_SECRET_KEY = process.env.API_SECRET_KEY || "your-api-secret-key-here";
const ORGANIZATION_ID = process.env.ORGANIZATION_ID || "john-jovan-phronesis";
const WEBSITE_ID = process.env.WEBSITE_ID || "johnjovanphronesis.com";

const rebilly = RebillyAPI({
    organizationId: ORGANIZATION_ID,
    sandbox: true,
    apiKey: API_SECRET_KEY,
    timeout: 5000,
});

app.use(express.static("public"));
app.use(express.json()); // Add JSON body parser

app.post("/create-cashier", async (req, res) => {
    try {
        const { currency = 'USD' } = req.body; // Extract currency from request body, default to USD
        
        const response = await rebilly.cashiers.create({
            data: {
                websiteId: WEBSITE_ID,
                customerId: "trainingcustomer",
                currency: currency, // Use the currency from request
            },
        });

        const cashierToken = response.fields.cashierToken;

        res.send({ cashierToken });
    } catch (error) {
        if (error?.response?.data) {
            console.error(error.response.data);
        } else {
            console.error(error);
        }
        res.status(500).send({ error: 'Failed to create cashier' });
    }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Running on port ${PORT}`));
