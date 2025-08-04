import {generateSpeechAudio} from "./textToAudio.js";
const process = async (text) => {
    try {
        const parsedText = parseJson(text);
        if(parsedText.to_user && parsedText.to_system) {
            if (!parsedText.to_system.word) {
                return {
                    message: parsedText.to_user
                };
            }
            // Generate audio for the word
            const file_name = Math.random().toString() + '.ogg';
            await generateSpeechAudio(parsedText.to_system.word, file_name);
            return {
                message : parsedText.to_user,
                file_name: file_name,
            };
        } else {
            return {
                message : parsedText.to_user
            }
        }
    } catch (error) {
        console.error( error);
        console.log(text)
        // Return a default message in case of error
      return {
        message: "Your English Teacher is confused!",
        error: error.message || "Unknown error"
      }
    }
}

const parseJson = (text) => {
    try {
        return JSON.parse(text);
    } catch (error) {
        return text;
    }
}

export default process;