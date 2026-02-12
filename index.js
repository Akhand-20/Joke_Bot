const TelegramBot =require('node-telegram-bot-api');

// const Token='7768411431:AAEkuvZfEwxGxhgTzTyYA40B7vDWkswzwN8'; stored at os level
const dotenv=require('dotenv')//returns an object with a function config 

const axios= require('axios')

dotenv.config();//whatever dotenv file present in my root folder it parses it store it for cureent session

//make a bot object which will use polling 
const bot=new TelegramBot(process.env.TELEGRAM_TOKEN,{polling:true})

bot.onText(/\/start/,(msg)=>{

    // console.log("Message received on the bot ",option)//on receiving the message what we have to do is written in this callback

    bot.sendMessage(msg.chat.id,"Hello 👋 I am bot i can tell u jokes \n Type /joke to get one 😄")
})

bot.onText(/\/joke/, async(option)=>{//making async beacuse have to raise network request
    const response=await axios.get('https://official-joke-api.appspot.com/random_joke')

    console.log(response.data)//response ke andar ek data property hogi 

    const setup=response.data.setup;

    const punchline=response.data.punchline

    bot.sendMessage(option.chat.id, setup + " , " + punchline)
})
