import { useState } from "react";
import { useNavigate } from "react-router";

function ImageUpload() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setSD] = useState("");
const [endDate, setED] = useState("");
const [imageName, setImageName] = useState("")
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
        console.log(`
            title: ${title},
            description: ${description},
            startDate: ${startDate},
            endDate: ${endDate},
            image-name: ${imageName}
            `);

            return "amongs";

      const response = await fetch("http://localhost:3000/api/create-survey", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({  }),
      });

      if (response.ok) {
        navigate("/admin/dashboard");
      } else {
        const message = await response.text();
        alert(message || "Username or password invalid");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const imageNameChangeThingy = (event:any) => {
    const imageNameThing = 0
    const imageNameInput = document.getElementById("image-name-input");
    setImageName(event.target.value)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="card w-96 bg-base-100 shadow-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-4">test img upload</h2>
        <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
          <input
            type="text"
            placeholder="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input input-bordered w-full"
            name="title"
          />
          <input
            type="text"
            placeholder="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input input-bordered w-full"
            name="description"
          />
          <input
            type="date"
            placeholder="startDate"
            value={startDate}
            onChange={(e) => setSD(e.target.value)}
            className="input input-bordered w-full"
            name="startDate"
          />
          <input
            type="date"
            placeholder="endDate"
            value={endDate}
            onChange={(e) => setED(e.target.value)}
            className="input input-bordered w-full"
            name="endDate"
          />

          <input type="file" id="" onChange={imageNameChangeThingy} />
          <input type="hidden" name="image-name" id="image-name-input" value={imageName}/>
          {/* Input yang hidden fungsinya buat ngecantum nama file yang dimasukin biar masuk
          ke request API, dari API masuk ke database. ada cara yang lebih baik tapi nanti aja */}

          <button type="submit" className="btn btn-primary w-full">
            submit survey
          </button>
        </form>
      </div>

     </div>
    
  );
}

export default ImageUpload;