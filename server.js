const express = require('express');

const app = express();

const PORT = process.env.PORT || 8080;

// Serve the frontend from the public folder
app.use(express.static('public'));


// Home page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// GET /api/services
app.get('/api/services', (req, res) => {
    const services = [
        {
            serviceId: "C001",
            serviceName: "Amazon EC2",
            category: "IaaS",
            pricingModel: "Pay-as-you-go"
        },
        {
            serviceId: "C002",
            serviceName: "AWS Lambda",
            category: "PaaS",
            pricingModel: "Pay-per-request"
        },
        {
            serviceId: "C003",
            serviceName: "Amazon S3",
            category: "SaaS",
            pricingModel: "Pay-as-you-go"
        },
        {
            serviceId: "C004",
            serviceName: "Google Cloud Run",
            category: "PaaS",
            pricingModel: "Pay-per-use"
        }
    ];

    res.json(services);
});

// GET /api/status
app.get('/api/status', (req, res) => {
    res.json({
        status: "Operational",
        developer: "Alen Saji",
        environment: "Cloud PaaS"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});