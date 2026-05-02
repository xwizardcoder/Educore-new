// "use client";

// import { useState } from "react";

// export default function QuizPage() {
//   const [description, setDescription] = useState("");
//   const [quiz, setQuiz] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const generateQuiz = async () => {
//     if (!description) return alert("Enter description");

//     setLoading(true);

//     try {
//       const res = await fetch("/api/generate-quiz", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ description }),
//       });

//       const data = await res.json();

//       if (data.quiz) {
//         setQuiz(data.quiz);
//       } else {
//         alert("Error generating quiz");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Something went wrong");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-6 md:px-10">
      
//       <div className="max-w-4xl mx-auto">
        
//         <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//           AI Quiz Generator
//         </h1>
//         <p className="text-gray-500 mt-1 text-sm">
//           Generate quiz questions instantly from any course description
//         </p>

//         <div className="mt-6 bg-white p-5 rounded-xl shadow-sm border border-gray-200">
//           <textarea
//             rows="4"
//             placeholder="Enter course description..."
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
//           />

//           <button
//             onClick={generateQuiz}
//             className="mt-4 w-full md:w-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition"
//           >
//             {loading ? "Generating..." : "Generate Quiz"}
//           </button>
//         </div>

//         <div className="mt-8 space-y-4">
//           {quiz.map((q, i) => (
//             <div
//               key={i}
//               className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
//             >
//               <h3 className="font-semibold text-gray-800">
//                 {i + 1}. {q.question}
//               </h3>

//               <div className="mt-3 space-y-2">
//                 {q.options.map((opt, idx) => (
//                   <div
//                     key={idx}
//                     className="border border-gray-200 rounded-lg px-3 py-2 text-sm hover:bg-gray-50"
//                   >
//                     {opt}
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-3 text-sm text-green-600 font-medium">
//                 Answer: {q.answer}
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }



"use client";

import { useState } from "react";
import { toast } from "react-toastify";

export default function QuizPage() {
  const [description, setDescription] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateQuiz = async () => {
    if (!description) return toast.warning("Enter description");

    setLoading(true);

    try {
      const res = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await res.json();

      if (data.quiz) {
        setQuiz(data.quiz);
        toast.success("Quiz generated successfully");
      } else {
        toast.error("Error generating quiz");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 md:px-10">
      
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          AI Quiz Generator
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Generate quiz questions instantly from any course description
        </p>

        <div className="mt-6 bg-white p-5 rounded-xl shadow-sm border border-gray-200">
          <textarea
            rows="4"
            placeholder="Enter course description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            onClick={generateQuiz}
            className="mt-4 w-full md:w-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition"
          >
            {loading ? "Generating..." : "Generate Quiz"}
          </button>
        </div>

        <div className="mt-8 space-y-4">
          {quiz.map((q, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
            >
              <h3 className="font-semibold text-gray-800">
                {i + 1}. {q.question}
              </h3>

              <div className="mt-3 space-y-2">
                {q.options.map((opt, idx) => (
                  <div
                    key={idx}
                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm hover:bg-gray-50"
                  >
                    {opt}
                  </div>
                ))}
              </div>

              <div className="mt-3 text-sm text-green-600 font-medium">
                Answer: {q.answer}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}