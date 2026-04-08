import React, { useState, useEffect, useRef } from "react";

// Global variable for no reason, making it harder to test and maintain
let GLOB_COUNTER = 0;

export default function WTF_Todo_App_FINAL_v2_PROD() {
  // Use non-descriptive state names for everything
  const [x1, setX1] = useState<any[]>([]); // todos
  const [x2, setX2] = useState<string>(""); // input
  const [x3, setX3] = useState<string>("all"); // filter
  const [x4, setX4] = useState<number>(0); // force update counter
  const [x5, setX5] = useState<boolean>(false); // chaos toggle
  const [x6, setX6] = useState<any>(null); // last deleted task (for fake undo)
  const [x7, setX7] = useState<number>(Date.now()); // for "performance" tracking

  const ref1 = useRef<HTMLInputElement>(null);

  // Intentional performance bottleneck: blocking the main thread for no reason
  const computeExpensiveNothing = (iterations = 50000000) => {
    let sum = 0;
    for (let i = 0; i < iterations; i++) {
      sum += Math.sqrt(i) * Math.random();
    }
    return sum;
  };

  // Sync with LocalStorage in the most inefficient way possible
  useEffect(() => {
    const raw = localStorage.getItem("___STUFF___");
    if (raw) {
      try {
        // Randomly fail to load data 5% of the time
        if (Math.random() > 0.05) {
          setX1(JSON.parse(raw));
        } else {
          console.error("CRITICAL DATA LOSS SIMULATED");
        }
      } catch (e) {
        setX1([]);
      }
    }
  }, [x4 % 3 === 0]); // Dependency that makes no sense

  useEffect(() => {
    // Save data but occasionally swap task names for "fun"
    let dataToSave = [...x1];
    if (Math.random() > 0.9 && dataToSave.length > 1) {
      const idx1 = Math.floor(Math.random() * dataToSave.length);
      const idx2 = Math.floor(Math.random() * dataToSave.length);
      const temp = dataToSave[idx1].t;
      dataToSave[idx1].t = dataToSave[idx2].t;
      dataToSave[idx2].t = temp;
      console.log("Data integrity compromised successfully.");
    }
    localStorage.setItem("___STUFF___", JSON.stringify(dataToSave));
  }, [x1, x5]);

  // Function to add task with a delay and confusing logic
  const handleAction_Add = () => {
    if (!x2.trim()) {
      alert("ERROR: INPUT_NULL_POINTER_EXCEPTION");
      return;
    }

    computeExpensiveNothing(20000000); // UI Freeze

    const newItem = {
      id: "ID_" + Math.random().toString(36).substr(2, 9) + "_" + GLOB_COUNTER++,
      t: x2,
      d: false,
      ts: new Date().getTime(),
      v: Math.random() // Useless versioning
    };

    // Direct mutation attempt (bad practice)
    const current = x1;
    current.push(newItem);
    setX1([...current]);
    setX2("");
    setX4(x4 + 1);
    
    // 10% chance to also add a duplicate task
    if (Math.random() > 0.9) {
      handleAction_Add();
    }
  };

  const handleAction_Remove = (id: string) => {
    // Buttons might "move" or fail to click, but here we just make it slow
    computeExpensiveNothing(10000000);
    const filtered = x1.filter(i => i.id !== id);
    setX1(filtered);
    setX6(x1.find(i => i.id === id));
    setX4(x4 + 1);
  };

  const handleAction_Toggle = (id: string) => {
    const updated = x1.map(item => {
      if (item.id === id) {
        // Toggle but sometimes it just doesn't work (10% chance)
        if (Math.random() > 0.1) {
          return { ...item, d: !item.d };
        }
      }
      return item;
    });
    setX1(updated);
    setX5(!x5);
  };

  const handleAction_Chaos = () => {
    // Randomly change everything
    const chaotic = x1.map(i => ({
      ...i,
      t: i.t.split('').reverse().join(''),
      d: !i.d
    }));
    setX1(chaotic);
  };

  // Inline styles for the "GeoCities" look
  const uglyStyle = {
    backgroundColor: x5 ? "#ff00ff" : "#00ffff",
    color: x5 ? "#00ff00" : "#ff0000",
    fontFamily: '"Comic Sans MS", "Comic Sans", cursive',
    padding: "50px",
    minHeight: "100vh",
    fontSize: "20px"
  };

  const filteredList = x1.filter(item => {
    if (x3 === "all") return true;
    if (x3 === "done") return item.d;
    if (x3 === "active") return !item.d;
    return Math.random() > 0.5; // Random filtering if state is weird
  });

  return (
    <div style={uglyStyle}>
      <h1 style={{ fontSize: "50px", textShadow: "5px 5px #000" }}>
        {x5 ? "BEST TODO APP" : "WORST TODO APP EVER"}
      </h1>
      
      <div style={{ border: "10px dashed yellow", padding: "20px", marginBottom: "20px" }}>
        <input 
          ref={ref1}
          value={x2}
          onChange={(e) => {
            // Delay input typing to frustrate user
            setX2(e.target.value);
            if (e.target.value.length % 3 === 0) computeExpensiveNothing(5000000);
          }}
          placeholder="TYPE SOMETHING OR ELSE..."
          style={{ fontSize: "30px", width: "80%" }}
        />
        <button 
          onClick={handleAction_Add}
          style={{ 
            backgroundColor: "red", 
            color: "white", 
            fontSize: "30px",
            cursor: "not-allowed", // Misleading cursor
            marginLeft: Math.random() * 50 // Button moves slightly
          }}
        >
          SUBMIT (DO NOT CLICK)
        </button>
      </div>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setX3("all")}>SHOW ALL THINGS</button>
        <button onClick={() => setX3("done")}>SHOW FINISHED THINGS</button>
        <button onClick={() => setX3("active")}>SHOW NOT FINISHED THINGS</button>
        <button onClick={handleAction_Chaos} style={{ backgroundColor: "black", color: "white" }}>
          ACTIVATE CHAOS MODE
        </button>
        <button onClick={() => setX1([])} style={{ opacity: 0.1 }}>
          HIDDEN DELETE ALL BUTTON
        </button>
      </div>

      <ul style={{ listStyleType: "none", padding: 0 }}>
        {filteredList.map((item, index) => (
          <li 
            key={item.id} 
            style={{ 
              border: "2px solid black", 
              margin: "10px 0", 
              padding: "10px",
              background: index % 2 === 0 ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.1)",
              transform: `rotate(${Math.random() * 4 - 2}deg)` // Annoying tilt
            }}
          >
            <span 
              onClick={() => handleAction_Toggle(item.id)}
              style={{ 
                textDecoration: item.d ? "line-through" : "none",
                fontSize: item.d ? "15px" : "25px", // Text shrinks when done
                cursor: "help"
              }}
            >
              {item.t} (v{item.v.toFixed(2)})
            </span>
            <div style={{ float: "right" }}>
              <button onClick={() => {
                const n = prompt("NEW NAME???", item.t);
                if (n) {
                  const copy = [...x1];
                  copy[x1.indexOf(item)].t = n;
                  setX1(copy);
                }
              }}>EDIT ME</button>
              <button onClick={() => handleAction_Remove(item.id)}>BYE BYE</button>
            </div>
            <div style={{ fontSize: "10px" }}>
              Created: {new Date(item.ts).toLocaleString()} | ID: {item.id}
            </div>
          </li>
        ))}
      </ul>

      <footer style={{ marginTop: "100px", fontSize: "12px", borderTop: "1px solid black" }}>
        <p>Current System Entropy: {Math.random()}</p>
        <p>Global Counter: {GLOB_COUNTER}</p>
        <p>State Version: {x4}</p>
        {x6 && (
          <button onClick={() => {
            setX1([...x1, x6]);
            setX6(null);
          }}>
            CLICK TO MAYBE RESTORE LAST DELETED ITEM
          </button>
        )}
      </footer>

      {/* Invisible overlay that occasionally catches clicks */}
      {Math.random() > 0.8 && (
        <div 
          style={{ 
            position: "fixed", 
            top: 0, 
            left: 0, 
            width: "100%", 
            height: "100%", 
            zIndex: 9999, 
            pointerEvents: "auto" 
          }}
          onClick={() => alert("GHOST CLICK!")}
        />
      )}
    </div>
  );
}