import {createRoot} from 'react-dom/client'
import Chat from "./Chat.tsx";
import {StreamProvider} from "./useStream.tsx";
import {BASE_URL} from "./utils/BASE_URL.ts";

createRoot(document.getElementById('root')!).render(
    <StreamProvider config={{
        urlForStreamEndpoint: `${BASE_URL}/Connect`, //Simply target the endpoint for connecting with a GET request
        connectEvent: "ConnectionResponse", //This value must correspond with the event string emitted by the connection method
    }}>
        <Chat/>
    </StreamProvider>
)
