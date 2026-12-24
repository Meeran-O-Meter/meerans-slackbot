import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    //Welcoming za userrrr
    app.event('member_joined_channel', async({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`<@U0A3CUSSP4J>, there's a strange creature at our doorstep..The name's <@${event.user}> apparently. How nice..`);
        };
    });

    //Hmm, lemme try adding responding to msgs zen
    app.message(/^(damn|damnnn|dayum|shit).*/, async({message, say}) => {
        await say(`And you kiss your mother with that mouth?`);
    });

    app.message(/^(fah|67|dayum|skibidi|sigma|rizz).*/, async({message, say}) => {
        await say(`Nuh uh, one more brainrot term out of you, and I'll send you to the Gulag.`);
    });
    
    await app.start(process.env.PORT || 3300);
    app.logger.info("Meeranpheus is online!")
})();
