import amqp from "amqplib";
import logger from "./logger.util.js";
import essenstialCreds from "../validators/creds.validator.js";

let amqpConnection = null
let channel = null

const EXCHANGE_NAME = "api_events"

const connectRabbitMQ = async () => {
    try {
        amqpConnection = await amqp.connect({
            protocol: "amqp",
            hostname: "rabbitmq",
            port: 5672
        });
        channel = await amqpConnection.createChannel();

        await channel.assertExchange(EXCHANGE_NAME, "topic", { durable: true })

        logger.info("Connected to RabbitMQ Server!")

        return channel;
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const publishEvent = async (routingKey, payload) => {
    if (!channel) {
        await connectRabbitMQ();
    }

    logger.info(`Payload: ${payload}`)

    channel.publish(EXCHANGE_NAME, routingKey, Buffer.from(JSON.stringify(payload)))

    logger.info(`Event Published Successfully! ${routingKey}`)
} 

export const consumeEvent = async (routingKey, callback) => {
    if (!channel) {
        await connectRabbitMQ();
    }

    const queue = await channel.assertQueue("", { exclusive: true });
    await channel.bindQueue(queue.queue, EXCHANGE_NAME, routingKey);

    channel.consume(queue.queue, (message) => {
        if (message) {
            const content = JSON.parse(message.content.toString());

            callback(content);

            channel.ack(message);
        }
    })

    logger.info(`Subscribed to Event: ${routingKey}`);
}

export default connectRabbitMQ;