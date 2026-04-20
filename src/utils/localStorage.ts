export const loadState = <T>(key: string): T | undefined => {

    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : undefined;
    }

    catch {
        return undefined
    }

}

export const saveState = <T>(key: string, state: T) => {

    try {
        localStorage.setItem(key, JSON.stringify(state));
    }
    catch {
        console.error("Error saving state");
    }
}
