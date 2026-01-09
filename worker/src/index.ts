import {createClient} from "redis";

const client = createClient();

async function main() {
    await client.connect();

    while(1) {
        const submission = await client.brPop("submissions", 0);
        // Actually run the users' code docker exec
        await new Promise((resolve) => setTimeout(resolve, 1000));
        
        // Send it to the pubsub
        console.log("Processed users' submission");
    }
}

main();
