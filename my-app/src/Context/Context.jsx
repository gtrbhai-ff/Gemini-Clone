import React, { createContext, useState } from 'react'
import runChat from '../Config/Gemini';

export const Context = createContext();

const ContextProvider = (props) => {

    const [input, setinput] = useState("");
    const [resultdata, setresultdata] = useState("");
    const [recentprompt, setrecentprompt] = useState("");
    const [previousprompt, setpreviousprompt] = useState([]);
    const [showresult, setshowresult] = useState(false);
    const [loading, setloading] = useState(false);


    const delaypara = (index, nextword) => {
        setTimeout(() => {
            setresultdata(pre => pre + nextword)
        }, 75 * index);
    }

    const onsent = async (prompt) => {

        setresultdata("");  // previous respons remove
        setloading(true);
        setshowresult(true);

        setrecentprompt(input);
        setpreviousprompt(pre => [...pre, input]);   // recent prompt

        const response = await runChat(input);


        // naku anavasarm 

        let responsearray = response.split("**");

        let newresponse = "";
        for (let i = 0; i < responsearray.length; i++) {
            if (i === 0 || i % 2 !== 1) {
                newresponse += responsearray[i]
            }
            else {
                newresponse += "<b>" + responsearray[i] + "</b>";
            }
        }

        let newresponce2 = newresponse.split("###" || "```").join("</br></br>")

        // setresultdata(newresponce2);


        let newarray = newresponce2.split(" ")
        for (let i = 0; i < newarray.length; i++) {
            const nextword = newarray[i];
            delaypara(i, nextword + " ")
        }
        setloading(false);
        setinput("");

    }

    // onsent("fuck")  // takes prompts from user

    const contextvalue = {
        previousprompt,
        setpreviousprompt,
        onsent,
        setrecentprompt,
        recentprompt,
        showresult,
        loading,
        input,
        setinput,
        resultdata,
        setresultdata,
    }

    return (
        <Context.Provider value={contextvalue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider;