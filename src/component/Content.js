import "./Content.css";
export default function Content({data}) {
  return (
    <main className="page-content">
      {data} Page
      <h1 id="hello" style={{backgroundColor: "black"}}>Hellllllo</h1>
    </main>
  )
}
