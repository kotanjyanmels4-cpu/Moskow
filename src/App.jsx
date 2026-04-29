import { useState } from "react";

function App() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1> Moscow</h1>

      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtCLd02GDZHERiwjcY8wUW_zP82VkJKPbMMg&s"
        alt="Moscow"
        style={{ width: "500px", borderRadius: "10px" }}
      />

      <br /><br />

      <button onClick={() => setShow(!show)}>
        {show ? "Hide info" : "Show info"}
      </button>

      {show && (
        <div>
          <p>•Москва — столица России.</p>
          <p>•Это один из крупнейших городов Европы.</p>
          <p>• Известна Красной площадью и Кремлём.</p>
        </div>
      )}
    </div>
  );
}

export default App;