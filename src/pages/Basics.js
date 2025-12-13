import Header from "../component/Header";
import Footer from "../component/Footer";
import Content from "../component/Content";
import { Helmet } from "react-helmet-async";

export default function Basics() {
  return (
    <div>
      <Helmet>
        <title>Basic Pges</title>
        <meta name="description" content="Basic Pges" />
        {/* inline style elements */}
        <style type="text/css">{`
        h4 {
            background-color: blue;
        }
    `}</style>
      </Helmet>
      <Header />
      <h4>Hellllllllllllllllo</h4>
      <Content data="Basic" />
      <Footer />
    </div>
  );
}
