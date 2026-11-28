const pubsub = (function () {
    const topics = {};
    let uid = 0;

    return {
        subscribe(topic, func) {
            const token = ++uid;
            if (!topics[topic]) {
                topics[topic] = [];
            }
            topics[topic].push({ token, func });
            return token;
        },
        unsubscribe(token) {
            let dihapus = false;
            for (const topic in topics) {
                const panjangAwal = topics[topic].length;
                topics[topic] = topics[topic].filter((sub) => sub.token !== token);
                if (topics[topic].length < panjangAwal) {
                    dihapus = true;
                }
            }
            return dihapus;
        },
        publish(topic, data) {
            if (!topics[topic]) {
                return 0;
            }
            topics[topic].forEach((sub) => sub.func(topic, data));
            return topics[topic].length;
        },
    };
})();

const tAni = pubsub.subscribe("olahraga", (t, d) => console.log(`Ani menerima [${t}]: ${d}`));
const tBudi = pubsub.subscribe("olahraga", (t, d) => console.log(`Budi menerima [${t}]: ${d}`));
const tCitra = pubsub.subscribe("teknologi", (t, d) => console.log(`Citra menerima [${t}]: ${d}`));

console.log("Terkirim ke:", pubsub.publish("olahraga", "Indonesia menang 2-0"));
console.log("Terkirim ke:", pubsub.publish("teknologi", "Rilis Node.js terbaru"));
console.log("Unsubscribe Budi:", pubsub.unsubscribe(tBudi));
console.log("Terkirim ke:", pubsub.publish("olahraga", "Final digelar besok"));
console.log("Terkirim ke:", pubsub.publish("kuliner", "Resep baru"));
console.log("Unsubscribe Budi lagi:", pubsub.unsubscribe(tBudi));