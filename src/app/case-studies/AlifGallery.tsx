"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const views = [
  ["home", "Homepage"],
  ["developers", "Danube development gallery"],
  ["journal", "Market journal"],
  ["phone", "Mobile developer directory"],
  ["contact", "Mobile contact page"],
  ["about", "About Alif"],
  ["services", "Property services"],
  ["sobha", "Sobha developments"],
  ["partners", "Partner programme"],
];

export function source(name: string) {
  return name === "home" ? "/assets/projects/alif-estates.png" : "/assets/projects/alif/" + name + ".jpg";
}

export default function AlifGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex(current => (current + step + views.length) % views.length);

  return <section className="wrap showcase">
    <small>Alif Properties</small>
    <div className="spread"><h2>Project gallery</h2><span>⤢ Click to enlarge</span></div>
    <div className="mosaic">
      {[[0,1,2],[3,4],[5,6,7,8]].map(column =>
        <div key={column[0]}>
          {column.map(i => <button key={i} onClick={() => {
            setIndex(i);
            dialog.current?.showModal();
          }}>
            <Image unoptimized fill src={source(views[i][0])} alt={views[i][1]} />
            <span aria-hidden="true">⤢</span>
          </button>)}
        </div>
      )}
    </div>
    <dialog ref={dialog} aria-label="Project screenshots" onKeyDown={event => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}>
      <div className="spread">
        <span aria-live="polite">{index + 1} / {views.length} · {views[index][1]}</span>
        <button onClick={() => dialog.current?.close()}>Close ×</button>
      </div>
      <Image unoptimized width={1899} height={870} src={source(views[index][0])} alt={views[index][1]} />
      <div className="spread">
        <button onClick={() => move(-1)}>← Previous</button>
        <button onClick={() => move(1)}>Next →</button>
      </div>
    </dialog>
  </section>;
}
