import styles from "./Flock.module.css";

export default function Flock() {
  return <div className={styles.flock} aria-hidden="true">
    {[[0,21,1],[32,8,.72],[58,27,.85],[79,2,.6],[110,17,.71]].map(([x,y,size], i) => (
      <svg key={i} viewBox="-24 -18 48 36" style={{left:x+"%",top:y+"%",width:size*23+"%"}}>
        <path d="M-7 2L-3 -1L3 0L9 -2L8 3L3 2L-3 4Z"/>
        <g style={{animationDelay:-i*.37+"s"}}>
          <path d="M0 3Q-7 -11 -23 -10L-17 -7L-21 -7Q-10 -6 0 4Q9 -6 21 -7L17 -7L23 -10Q7 -11 0 3"/>
        </g>
      </svg>
    ))}
  </div>;
}
