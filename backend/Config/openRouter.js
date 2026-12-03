const open = require('openai'); 

const openRouter=new open({
    baseURL:'https://openrouter.ai/api/v1',
    apikey:process.env.OPENROUTER_API_KEY,
})
module.exports=openRouter