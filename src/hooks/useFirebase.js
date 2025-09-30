import {initializeApp} from 'firebase/app';
import {getDatabase, ref, set, onValue, push, remove} from 'firebase/database';

const firebaseConfig = {
    apiKey: "AIzaSyC_gnGsdEExsP1-d9VlA5cUiJlNmMiE0FM",
    authDomain: "showcaseevents-1f074.firebaseapp.com",
    databaseURL: "https://showcaseevents-1f074-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "showcaseevents-1f074",
    storageBucket: "showcaseevents-1f074.firebasestorage.app",
    messagingSenderId: "500298151074",
    appId: "1:500298151074:web:54f9638f004b6f61f7d3fb"
};

const app = initializeApp(firebaseConfig);
import { useCallback } from "react";
const db = getDatabase(app);
/* Hardcoded firebase path for Test User  */
const userPath = 'users/user_test/';
// const userPath = 'users/user_local/';

/* Return function for real time state update for 'valuePath'  */
const onDbValueChange = (valuePath, setStateCallback, emptyData ='') => {
    const eventRef = ref(db, userPath + valuePath);

    return onValue(eventRef, (snapshot) => {
        const data = snapshot.val();
        setStateCallback(data || emptyData);
    });
}

const setDbValue = (valuePath, value) => {
    set(ref(db, userPath + valuePath), value)
}

const onDbConversationsChange = ( setChatStateCallback) => {
    const messagesRef = ref(db, userPath + "conversations"); // your path
    return onValue(messagesRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
            // Convert object to array
            console.log("snapshot", snapshot.val())
            const items = Object.entries(data).map(([id, value]) => ({
                id,
                ...value
            }));
            console.log("snapshot items", items)
            setChatStateCallback(items);
        } else {
            setChatStateCallback([]);
        }
    });
}

const saveConversation = (conversation)=>{
    const listRef = ref(db, userPath + 'conversations');
    push(listRef, conversation);
}

export {
    db,
    ref,
    set,
    onValue,
    onDbValueChange,
    setDbValue,
    saveConversation,
    onDbConversationsChange
};

