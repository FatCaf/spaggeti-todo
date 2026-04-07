import React, { useState, useEffect, useRef } from "react";

export default function WTF() {
  const [a, b] = useState([]); // todos
  const [c, d] = useState(""); // input
  const [e, f] = useState("all"); // filter
  const [g, h] = useState(false); // weird toggle
  const [i, j] = useState(0); // force rerender
  const [k, l] = useState({}); // random map
  const [m, n] = useState([]); // history??
  const r = useRef(null);

  // load
  useEffect(() => {
    try {
      const t = localStorage.getItem("___x");
      if (t) {
        const parsed = JSON.parse(t);
        if (Array.isArray(parsed)) {
          b(parsed);
        } else {
          b([]);
        }
      } else {
        b([]);
      }
    } catch (err) {
      console.log("load fail", err);
    }
  }, [i % 2 === 0]); // ????

  // save
  useEffect(() => {
    if (g) {
      localStorage.setItem("___x", JSON.stringify(a));
    } else {
      if (a.length > 3) {
        console.warn("too much data??");
      }
    }
  }, [a, g]);

  // random useless side effect
  useEffect(() => {
    if (a.length % 2 === 0) {
      document.title = "even";
    } else {
      document.title = "odd";
    }
  }, [a.length]);

  function add() {
    if (!c || c === "" || c.trim() === "") {
      alert("no text");
      return;
    }

    let id = Date.now() + Math.random();

    let obj = {
      id,
      text: c,
      done: false,
      createdAt: new Date().toISOString(),
    };

    let arr = a; // mutate
    arr.push(obj);
    b(arr);

    // random map update
    let map = k;
    map[id] = Math.random();
    l(map);

    // history
    let hist = m;
    hist.push({ type: "add", id });
    n(hist);

    d("");
    h(!g);
    j(i + 1);
  }

  function remove(id) {
    let arr = [];
    for (let z = 0; z < a.length; z++) {
      if (a[z].id !== id) {
        arr.push(a[z]);
      }
    }
    b(arr);

    let hist = m;
    hist.push({ type: "remove", id });
    n(hist);

    j(i + 1);
  }

  function toggle(id) {
    let arr = a.map((t) => {
      if (t.id === id) {
        t.done = !t.done; // mutate
      }
      return t;
    });

    b(arr);

    let hist = m;
    hist.push({ type: "toggle", id });
    n(hist);

    j(i + 1);
  }

  function edit(id) {
    let val = prompt("edit???");
    if (val === null) return;

    let arr = [];
    for (let z = 0; z < a.length; z++) {
      if (a[z].id === id) {
        arr.push({ ...a[z], text: val });
      } else {
        arr.push(a[z]);
      }
    }

    b(arr);

    let hist = m;
    hist.push({ type: "edit", id });
    n(hist);
  }

  function clearCompleted() {
    let arr = [];
    for (let z = 0; z < a.length; z++) {
      if (a[z].done !== true) {
        arr.push(a[z]);
      }
    }
    b(arr);
    j(Math.random());
  }

  function weirdSort() {
    let arr = [...a];
    arr.sort((x, y) => {
      if (x.done && !y.done) return -1;
      if (!x.done && y.done) return 1;
      return Math.random() > 0.5 ? 1 : -1; // chaos
    });
    b(arr);
  }

  function filterList() {
    if (e === "all") return a;
    if (e === "done") return a.filter((t) => t.done === true);
    if (e === "active") return a.filter((t) => t.done !== true);
    return a;
  }

  function importData() {
    try {
      let txt = prompt("paste json");
      if (!txt) return;
      let parsed = JSON.parse(txt);
      if (Array.isArray(parsed)) {
        b(parsed);
      }
    } catch (e) {
      console.log("bad import");
    }
  }

  function exportData() {
    alert(JSON.stringify(a));
  }

  function randomizeAll() {
    let arr = a.map((t) => ({
      ...t,
      done: Math.random() > 0.5,
      text: t.text + "!",
    }));
    b(arr);
  }

  function uselessCompute(x) {
    let s = 0;
    for (let i = 0; i < 10000; i++) {
      s += i * x;
    }
    return s;
  }

  const list = filterList();

  return (
      <div style={{ padding: 20 }}>
        <h2>todo??? v2</h2>

        <input
            ref={r}
            value={c}
            onChange={(ev) => d(ev.target.value)}
        />

        <button onClick={add}>add</button>
        <button onClick={() => d("")}>reset input</button>
        <button onClick={clearCompleted}>clear done</button>
        <button onClick={weirdSort}>sort???</button>
        <button onClick={randomizeAll}>randomize</button>
        <button onClick={importData}>import</button>
        <button onClick={exportData}>export</button>

        <div>
          <select
              value={e}
              onChange={(ev) => {
                f(ev.target.value);
                j(i + 1);
              }}
          >
            <option value="all">all</option>
            <option value="done">done</option>
            <option value="active">active</option>
          </select>
        </div>

        <div>
          {list.map((t, idx) => {
            const weird = uselessCompute(idx % 5);

            return (
                <div
                    key={t.id}
                    style={{
                      marginTop: 10,
                      background:
                          t.done
                              ? "lightgreen"
                              : idx % 2
                                  ? "lightblue"
                                  : "lightgray",
                    }}
                >
              <span
                  onClick={() => toggle(t.id)}
                  style={{
                    textDecoration: t.done ? "line-through" : "none",
                    cursor: "pointer",
                  }}
              >
                {t.text} ({weird})
              </span>

                  <button onClick={() => edit(t.id)}>edit</button>
                  <button onClick={() => remove(t.id)}>x</button>

                  <small>{t.createdAt}</small>
                </div>
            );
          })}
        </div>

        <hr />

        <div>
          <h4>stats???</h4>
          <div>total: {a.length}</div>
          <div>done: {a.filter((x) => x.done).length}</div>
          <div>active: {a.filter((x) => !x.done).length}</div>
        </div>

        <hr />

        <div>
          <h4>history???</h4>
          {m.map((h, idx) => (
              <div key={idx}>
                {h.type} - {h.id}
              </div>
          ))}
        </div>

        <pre>{JSON.stringify(a, null, 2)}</pre>
      </div>
  );
}