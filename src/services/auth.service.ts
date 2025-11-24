import { HOST_API } from "./environment";

export const login = async (email: string, password: string) => {
        // header configuration
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/x-www-form-urlencoded");
    
        // body configuration
        const urlEncoded = new URLSearchParams();
    
        // append email
        urlEncoded.append("email", email);
        // append password
        urlEncoded.append("password", password);
    
        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: urlEncoded,
        }
    
        const loginProcess = await fetch(`${HOST_API}/auth/auth/login`, requestOptions);
    
        const result = await loginProcess.json();
        const resultCondition = loginProcess.ok;
        let dataProfile: object = {};

        if (resultCondition === true) {
            dataProfile = await getProfile(result.data.access_token);
        }

        if (resultCondition === true) localStorage.setItem("access_token", result.data.access_token);
        if (resultCondition === true) localStorage.setItem("refresh_token", result.data.refresh_token);
        if (resultCondition === true) localStorage.setItem("profile", JSON.stringify(dataProfile));

        return {
            status: resultCondition,
            message: result.message
        }
}

export const authCheck = async () => {
    const accessToken: string | null = localStorage.getItem('access_token');
    const refreshToken: string | null = localStorage.getItem('refresh_token');
    
    if (accessToken == null) {
        alert('Unauthorized!');

        window.location.href = "/";
        return;
    }

    const dataProfile = await getProfile(accessToken);

    if (dataProfile.response.status == 403) {
        const newToken = await regenerateAccessToken(refreshToken);

        if (newToken.response.status == 403) {
            logout();
            return;
        }

        localStorage.setItem('access_token', newToken.response_json.data.access_token)
    }
}

export const getProfile = async (token: string) => {
    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${token}`);

    const requestOptions = {
        method: "GET",
        headers: myHeaders,
    }

    const profileProcess = await fetch(`${HOST_API}/auth/user/profile`, requestOptions);
    const result = await profileProcess.json();

    return {
        response: profileProcess,
        data: result
    };
}

export const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("profile");
    window.location.href = "/";
}

const regenerateAccessToken = async (refreshToken: string) => {
    const myHeaders = new Headers();

    myHeaders.append("Authorization", `Bearer ${refreshToken}`)

    const requestOptions: object = {
        method: 'POST',
        headers: myHeaders
    }

    const responseRefreshToken = await fetch(`${HOST_API}/auth/auth/refresh-token`, requestOptions);
    const resultToken = await responseRefreshToken.json();

    return {
        response: responseRefreshToken,
        response_json: resultToken
    };
}