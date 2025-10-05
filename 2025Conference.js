/*
This is an example of piece of middleware that allows a PowerBI to pull data from Rent Manager.
This is just a very basic example showing how to get started using the Rent Manager API.
It is recommended you don't use this example in production.
I have included notes about how I would update portions of this example to be more production ready.

*/
//Loads the built in node http module
//Look into something like express.js for a production application
const http = require('http'); 

//Setup my credentials to use for the server.

//If doing this for production the credentials would be in a seperate env file.

const CompanyCode = ``;

const RMCredentials = {
    Username: 'xxxxx',
    Password: 'xxxxx',
  };

  const server = http.createServer(async(req,res)=>{
    const AuthResponse = await fetch(`https://${CompanyCode}.api.rentmanager.com/Authentication/AuthorizeUser`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(RMCredentials),
    });
    const AuthToken = await AuthResponse.json();
    const TenantResponse = await fetch(`https://${CompanyCode}.api.rentmanager.com/Tenants`,{
      method:'GET',
      headers:{'Content-Type': 'application/json','X-RM12Api-ApiToken':AuthToken}
    });
    const TenantsJSON = await TenantResponse.json();
    console.table(TenantsJSON);
    res.write(JSON.stringify(TenantsJSON));
    res.end();
  });

//Server Listening to Port 3000
//Most likely the port would be included in an env file.  
server.listen((3008));