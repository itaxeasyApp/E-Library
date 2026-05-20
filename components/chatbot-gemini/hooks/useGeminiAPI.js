// // "use client";

// // import { useCallback, useState } from 'react';

// // const useGeminiAPI = () => {
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState(null);

// //   const sendMessageToGemini = useCallback(async (message, history = [], context = '') => {
// //     setLoading(true);
// //     setError(null);

// //     try {
// //       const response = await fetch('/api/chat', {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //         },
// //         body: JSON.stringify({
// //           message,
// //           history,
// //           context,
// //         }),
// //       });

// //       const data = await response.json();

// //       if (!response.ok) {
// //         throw new Error(data?.error || 'Failed to get response from chat API.');
// //       }

// //       return data.text || 'I could not generate a response.';
// //     } catch (err) {
// //       const message = err?.message || 'Chat request failed.';
// //       setError(message);
// //       throw new Error(message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, []);

// //   return {
// //     sendMessageToGemini,
// //     loading,
// //     error,
// //   };
// // };

// // export default useGeminiAPI;

// "use client";

// import { useCallback, useState } from "react";

// const useGeminiAPI = () => {
//   const [loading, setLoading] = useState(false);

//   const [error, setError] = useState(null);

//   const sendMessageToGemini = useCallback(
//     async (
//       message,
//       history = [],
//       context = ""
//     ) => {
//       try {
//         setLoading(true);

//         setError(null);

//         console.log("Sending message:", message);

//         const response = await fetch("/api/chat", {
//           method: "POST",

//           headers: {
//             "Content-Type": "application/json",
//           },

//           body: JSON.stringify({
//             message,
//             history,
//             context,
//           }),
//         });

//         const data = await response.json();

//         console.log("Chat API Response:", data);

//         if (!response.ok) {
//           throw new Error(
//             data?.error ||
//               "Failed to get response from chat API."
//           );
//         }

//         if (!data?.text) {
//           throw new Error(
//             "No response text received from API."
//           );
//         }

//         return data.text;

//       } catch (err) {
//         console.error("Gemini Hook Error:", err);

//         const errorMessage =
//           err?.message || "Chat request failed.";

//         setError(errorMessage);

//         return `Error: ${errorMessage}`;

//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   return {
//     sendMessageToGemini,
//     loading,
//     error,
//   };
// };

// export default useGeminiAPI;

"use client";

import { useCallback, useState } from "react";

const useGeminiAPI = () => {
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  const sendMessageToGemini = useCallback(
    async (
      message,
      history = [],
      context = ""
    ) => {

      try {

        setLoading(true);

        setError(null);

        console.log(
          "Sending message:",
          message
        );

        const response = await fetch(
          "/api/chat",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              message,
              history,
              context,
            }),
          }
        );

        const data =
          await response.json();

        console.log(
          "Chat API Response:",
          data
        );

        // QUOTA / RATE LIMIT
        if (response.status === 429) {

          return "AI service is temporarily busy. Please wait 1 minute and try again.";

        }

        // OTHER API ERRORS
        if (!response.ok) {

          return (
            data?.error ||
            "Failed to get response from chat API."
          );

        }

        // EMPTY RESPONSE
        if (!data?.text) {

          return "No response generated.";

        }

        // SUCCESS
        return data.text;

      } catch (err) {

        console.error(
          "Gemini Hook Error:",
          err
        );

        const errorMessage =
          err?.message ||
          "Chat request failed.";

        setError(errorMessage);

        return `Error: ${errorMessage}`;

      } finally {

        setLoading(false);

      }
    },
    []
  );

  return {
    sendMessageToGemini,
    loading,
    error,
  };
};

export default useGeminiAPI;