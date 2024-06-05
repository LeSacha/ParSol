import { Empty, JSONCodec, StringCodec, connect } from "nats";
import { v4 as uuidv4 } from "uuid";

const sc = StringCodec();
const jc = JSONCodec();

async function connectNats() {
  try {
    const nc = await connect({ servers: "nats://localhost:4222" });
    console.log(`connected to ${nc.getServer()}`);
    // this promise indicates the client closed
    // const done = nc.closed();
    // do something with the connection

    // close the connection
    // await nc.close();
    // check if the close was OK
    // const err = await done;
    // if (err) {
    //   console.log(`error closing:`, err);
    // }
    return nc;
  } catch (err) {
    console.log(`error connecting to ${JSON.stringify(err)}`);
  }
}

export async function send(subject: string, data: any) {
  const nc = connectNats();
  const res: any = await (await nc)
    .request(subject, jc.encode({ data, id: uuidv4() }), { timeout: 1000 })
    .then((m) => {
      console.log(`got response: ${sc.decode(m.data)}`);
      return jc.decode(m.data);
    })
    .catch((err) => {
      console.log(`problem with request: ${err.message}`);
    });
  console.log("🚀 ~ send ~ res:", res);
  return res.response;
}

export async function emit(subject: string, data: any) {
  console.log("🚀 ~ emit ~ subject: string, data: any:", subject, data);
  const nc = connectNats();
  (await nc).publish("test", jc.encode({ message: "world" }));
}
