
import Newsletter from '../components/Newsletter';
import Brands from '../components/Brands';
import HeroSection from '../components/HeroSection';
import ProductsSection from '../components/ProductsSection';
import { useSite } from "../context/SiteContext";
import BrowsingSTyles from "../components/BrowsingSTyles";
import { motion } from "motion/react";
import { fadeInUp } from "../Utils/Motion";

const Home = () => {
    const { products: Products } = useSite();
    const ProductsLoading = false;

    return (
        <div className="animate-fade-up">
            <HeroSection />
            <Brands />
            <ProductsSection title={"Top Selling"} tag={"top_selling"} products={Products} ProductsLoading={ProductsLoading} />
            <div className="py-5 bg-wh"></div>
            <motion.div
                variants={fadeInUp}
                
                initial="hidden"
                whileInView="visible"                  
                viewport={{ amount: 0.2 }} 
                
                >
                <Newsletter />

            </motion.div>
            <ProductsSection title={"New Arrivals"} tag={"new_arrival"} products={Products} ProductsLoading={ProductsLoading} />
            <BrowsingSTyles />

        </div>
    );
};

export default Home;

