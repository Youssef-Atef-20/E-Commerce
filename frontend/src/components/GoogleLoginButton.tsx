import { useEffect, useRef, useState } from "react";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import api from "../Api";

const GoogleLoginButton = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(300);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const update = () => {
            setWidth(Math.min(400, Math.max(120, Math.floor(el.offsetWidth))));
        };

        update();
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    function onSuccess(codeResponse: CredentialResponse) {
        api.post("/auth/google", { code: codeResponse.credential })
            .then(_res => {
                location.reload();
            })
            .catch(e => {
                const msg =
                    e?.response?.data?.message ||
                    "Something went wrong";
                alert(msg);
            });
    }

    function onError() {
        alert("Error logging in with google");
    }

    return (
        <div ref={ref} className="w-full justify-center flex cursor-pointer">
            <GoogleLogin
                onSuccess={onSuccess}
                onError={onError}
                width={width.toString()}
            />
        </div>
    );
};

export default GoogleLoginButton;