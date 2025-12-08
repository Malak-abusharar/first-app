export default function Content({data, developer}) {
  return (
    <main className="page-content">
      {data} Page
      <br/>
      Developer: {developer}
    </main>
  )
}
