import { useState, type FormEvent } from "react";
import Button from "../animated components/Button";
import { showErrorToast, showSuccessToast } from "../Utils/toast";

const Newsletter = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            showErrorToast("Please enter a valid email address");
            return;
        }
        showSuccessToast("Your response has been submitted.");
        setEmail("");
    };

    return (
        <div className="w-full h-auto px-5 py-5 bg-wh flex justify-center">
            <div className="w-full lg:w-[90%] bg-black rounded-4xl flex lg:flex-row flex-col justify-between items-center py-10 lg:py-0">
                <div className="w-full lg:w-[60%] font-accent uppercase font-bold lg:text-5xl text-3xl text-wh py-5 px-10 h-40 lg:h-48 flex items-center">
                    Stay uptodate to our latest stock
                </div>
                <form
                    onSubmit={handleSubmit}
                    className="w-full lg:w-[40%] text-wh py-5 px-10 flex flex-col justify-center items-center gap-3"
                >
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="btn-primary bg-wh text-black outline-none w-full lg:w-[80%]"
                        placeholder="yourmail@provider.com"
                    />
                    <Button type="submit" className="bg-wh text-black w-full lg:w-[80%]">
                        Subscribe
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Newsletter;