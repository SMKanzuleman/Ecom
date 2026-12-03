import { createContext, useContext, useEffect, useState } from "react";
import API from "../Utils/API";

interface SiteContextType {
    isInitialLoading: boolean;
    progress: number;
    footerData: any;
    products: any[];
    homeStyles: any[];
}

const SiteContext = createContext<SiteContextType>({
    isInitialLoading: true,
    progress: 0,
    footerData: null,
    products: [],
    homeStyles: [],
});

export const SiteProvider = ({ children }: { children: React.ReactNode }) => {
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [footerData, setFooterData] = useState<any>(null);
    const [products, setProducts] = useState<any[]>([]);
    const [homeStyles, setHomeStyles] = useState<any[]>([]);

    useEffect(() => {
        const loadInitialData = async () => {
            const totalTasks = 3;
            let completed = 0;

            const markDone = () => {
                completed += 1;
                setProgress(Math.round((completed / totalTasks) * 100));
            };

            try {
                const [footerRes, productsRes, stylesRes] = await Promise.allSettled([
                    API.get("/site/footer").finally(markDone),
                    API.get("/products").finally(markDone),
                    API.get("/products/HomeStyles").finally(markDone),
                ]);

                if (footerRes.status === "fulfilled" && footerRes.value.data?.Footer) {
                    setFooterData(footerRes.value.data.Footer);
                }
                if (productsRes.status === "fulfilled" && productsRes.value.data?.AllProducts) {
                    setProducts(productsRes.value.data.AllProducts);
                }
                if (stylesRes.status === "fulfilled" && stylesRes.value.data?.homeStyles) {
                    setHomeStyles(stylesRes.value.data.homeStyles);
                }
            } catch (error) {
                console.error("Failed to load initial site data:", error);
            } finally {
                setProgress(100);
                setTimeout(() => {
                    setIsInitialLoading(false);
                }, 300);
            }
        };

        loadInitialData();
    }, []);

    return (
        <SiteContext.Provider value={{ isInitialLoading, progress, footerData, products, homeStyles }}>
            {children}
        </SiteContext.Provider>
    );
};

export const useSite = () => useContext(SiteContext);
