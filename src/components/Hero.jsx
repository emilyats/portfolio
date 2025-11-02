import FadeContent from "./reactbits/FadeContent";
import Welcome from '../assets/Welcome.png';

export default function Hero() {
  return (
    <div>
        <h1 className="text-center">
            Hey there!
        </h1>
        <div className="min-h-screen flex items-center justify-center pt-24 px-8">
        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
            <img src={Welcome} alt="Welcome" className="max-w-full h-auto" />
        </FadeContent>
        </div>
    </div>
  );    
}
