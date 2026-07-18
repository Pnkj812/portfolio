import { GENERAL_INFO } from '@/lib/data';
import VisitorCounter from '@/components/VisitorCounter';

const Footer = () => {
    return (
        <footer className="text-center pb-5" id="contact">
            <div className="container">
                <p className="text-lg">Have a project in mind?</p>
                <a
                    href={`mailto:${GENERAL_INFO.email}`}
                    className="max-w-full break-all text-2xl xs:text-3xl sm:text-4xl font-anton inline-block mt-5 mb-10 hover:underline"
                >
                    {GENERAL_INFO.email}
                </a>

                <div>
                    <p className="text-muted-foreground">
                        Design & built by PANKAJ SINGH
                    </p>
                    <VisitorCounter />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
