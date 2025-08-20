const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const request = require("request");
const X2JS = require("x2js");
 
const app = express();
const PORT = 8000;
 
app.use(cors());
app.use(bodyParser.json());
 
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});
 
// Customer Login Route
app.post("/custlogin", (req, res) => {
    console.log("Received body:", req.body);
    const { username, password } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUSTOMER_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
         <IV_PASSWORD>${password}</IV_PASSWORD>
      </urn:ZFM_CUSTOMER_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_customer_login_gvp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
            console.log("SAP Response Body >>>", body); 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
 
// Customer profile route
app.post("/custprofile", (req, res) => {
    const { username } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_PROFILE_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
      </urn:ZFM_PROFILE_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_profile_gvp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
 
// Customer inquiry
app.post("/custinquiry", (req, res) => {
    const { username } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_INQUIRY_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
      </urn:ZFM_INQUIRY_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_inquiry_gvp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
 
// Customer sales order data
app.post("/custsalesorder", (req, res) => {
    const { username } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_SALES_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
      </urn:ZFM_SALES_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_sales_gvp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
 
// Customer list of delivery
app.post("/custdelivery", (req, res) => {
    const { username } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_DELIVERY_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
      </urn:ZFM_DELIVERY_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_delivery_gvp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
//INVOICE DISPLAY
app.post("/custinvoicedisplay", (req, res) => {
    const { username } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_INVOICE_DISPLAY_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
      </urn:ZFM_INVOICE_DISPLAY_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_invoice_display_gp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
// Customer invoice form
app.post("/custinvoice", (req, res) => {
    const { username } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_INVOICE_GP>
         <IV_DOC>${username}</IV_DOC>
      </urn:ZFM_INVOICE_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_invoice_new_gp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
 // Customer payment aging
app.post("/custpayaging", (req, res) => {
    const { username } = req.body;

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_PAY_AGE_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
      </urn:ZFM_PAY_AGE_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_pay_age_gvp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

// CREDIT & DEBIT MEMO
app.post("/custcd", (req, res) => {
    const { username } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CREDIT_DEBIT_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
      </urn:ZFM_CREDIT_DEBIT_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_credit_debit_gvp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
 
// CUSTOMER OVERALL SALES DATA
app.post("/custoverallsales", (req, res) => {
    const { username } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_OVERALL_SALES_GP>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
      </urn:ZFM_OVERALL_SALES_GP>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_overall_sales_gvp?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
 
app.listen(PORT, () => {
    console.log(`Customer Login Server running on http://localhost:${PORT}`);
});
 
 