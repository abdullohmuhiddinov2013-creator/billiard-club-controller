import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../1234";
import { Drawer } from "vaul";

const Dashboard = () => {
  const [tables, setTables] = useState<any[]>([]);
  const [bar, setBar] = useState<any[]>([]);
  const getCol = collection(db, "stollar");
  const getCol2 = collection(db, "bar");
  const [daromad, setDaromad] = useState(0);

  useEffect(() => {
    getBar();
  }, []);

  function getBar() {
    getDocs(getCol2).then((res) => {
      const a = res.docs.map((itm) => {
        return { ...itm.data(), id: itm.id, quantity: 0 };
      });
      setBar(a);
      getTables(a);
    });
  }

  function getTables(barList:any[]) {
    getDocs(getCol).then((res) => {
      const a = res.docs.map((itm) => {
        const data:any = itm.data()
        let sek = new Date().getSeconds() - data.sek
        let min = new Date().getMinutes() - data.min
        let hour = new Date().getHours() - data.hour

        return { ...data, id: itm.id, paused:false, sek2: data.isAvailable ? 0 : sek < 0 ? sek + 60 : sek, min2: data.isAvailable ? 0 : sek < 0 ? (min- 1 < 0 ? min + 59 : min - 1) : min, hour2: data.isAvailable ? 0 : min < 0 || (min === 0 && sek < 0) ? hour - 1 : hour, bar: barList.map((itm:any) => {return {...itm, quantity:0}}) };
      });
      setTables(a);
      a.map((itm:any) => {
        if(!itm.isAvailable){
          setInterval(()=>timer(itm.id), 1000);
        }
      })
    });
  }

  function plus(id: string, id2:string) {
    setTables(p => p.map((itm:any) => {return (itm.id === id ? {...itm, bar: itm.bar.map((itm:any)=>{return itm.id === id2 ? { ...itm, quantity: itm.quantity + 1 } : itm})} : itm)}));
  }

  function minus(id: string, id2:string) {
    setTables(p => p.map((itm:any) => {return (itm.id === id ? {...itm, bar: itm.bar.map((itm:any)=>{return itm.id === id2 ? { ...itm, quantity: itm.quantity - 1 } : itm})} : itm)}));
  }

  const a = tables.filter((itm) => !itm.isAvailable);
  const b = tables.filter((itm) => itm.isAvailable);

  function timer(id:string) {
    setTables(p=>{
      return p.map(itm=>{
        if(itm.id !== id || itm.paused || itm.isAvailable){
          return itm
        }

        let sek = new Date().getSeconds() - itm.sek
        let min = new Date().getMinutes() - itm.min
        let hour = new Date().getHours() - itm.hour

        return {...itm,sek2: sek < 0 ? sek + 60 : sek,min2: sek < 0 ? (min- 1 < 0 ? min + 59 : min - 1) : min,hour2: min < 0 || (min === 0 && sek < 0) ? hour - 1 : hour}
      })
    })  
  }

  function start(id:string) {
      const oneDoc = doc(getCol,id)
      const startTime = `${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`
      const sek = new Date().getSeconds()
      const min = new Date().getMinutes()
      const hour = new Date().getHours()
      updateDoc(oneDoc, {isAvailable: false, startTime:startTime, sek:sek, min:min, hour:hour}).then(()=>{
            setInterval(()=>timer(id), 1000);
            setTables(p => {
              return p.map((itm:any) => {
                return itm.id === id ? {...itm,isAvailable:false,paused:false,startTime:startTime,sek:sek,min:min,hour:hour,sek2:0,min2:0,hour2:0,bar:bar.map((itm:any) => {return {...itm, quantity:0}})} : itm
              })
            })
          })
  }

  function stopModal(id:string, open:boolean) {
    setTables(p => {
      return p.map((itm:any) => {
        return itm.id === id ? {...itm, paused:open} : itm
      })
    })
  }

  function stop(id:string) {
      const oneDoc = doc(getCol,id)
      const table = tables.find(itm => itm.id === id)
      let tableBarPrice = 0
      table.bar.map((itm:any) => {
        tableBarPrice += itm.price * itm.quantity
      })
      const gamePrice = (table.hour2 * 60 + table.min2) * (table.price/60)
      updateDoc(oneDoc, {isAvailable: true}).then(()=>{
        setDaromad(p => p + tableBarPrice + gamePrice)
        setTables(p => {
          return p.map((itm:any) => {
            return itm.id === id ? {...itm,isAvailable:true,paused:false,bar:bar.map((itm:any) => {return {...itm, quantity:0}})} : itm
          })
        })
      })
  }

  return (
    <div className="dashboard-page">
      <div className="topbar">
        <div>
          <h1>Dashboard</h1>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="stats-grid">
          <StatCard color="blue" label="Jami stollar" value={tables.length} />
          <StatCard color="green" label="Bo'sh stollar" value={b.length} />
          <StatCard color="red" label="Band stollar" value={a.length} />
          <StatCard color="gold" label="Bugungi daromad" value={daromad + " so'm"} />
        </div>

        <div className="tables-grid">
          {
          tables.map((itm) => {
            let tableBarPrice = 0
            itm.bar?.map((barItem:any) => {
              tableBarPrice += barItem.price * barItem.quantity
            })
            const gamePrice = (itm.hour2 * 60 + itm.min2) * (itm.price/60)

            return (
              <div className="table-card" key={itm.id}>
                <div className="table-card-head">
                  <h2>{itm.name}</h2>
                  <span className={itm.isAvailable ? "status-badge free" : "status-badge busy"}>{itm.isAvailable ? "BO'SH" : "BAND"}</span>
                </div>

                <div className="table-image" role="img"></div>

                {
                  !itm.isAvailable && (
                    <div className="table-meta">
                      <strong>{`${itm.hour2}:${itm.min2}:${itm.sek2}`}</strong>
                      <span>Boshlangan: {itm.startTime}</span>
                    </div>
                  )
                }

                {
                    itm.isAvailable ? (
                        <button onClick={() => start(itm.id)} className="start-button" type="button">Start</button>
                    ) : (
                      <div className="table-actions">
                      <Drawer.Root direction="right" onOpenChange={(open) => stopModal(itm.id, open)}>
                        <Drawer.Trigger asChild>
                          <button  className="stop-button">Stop</button>
                        </Drawer.Trigger>
                        <Drawer.Portal>
                          <Drawer.Overlay className="drawer-overlay" />
                          <Drawer.Content className="drawer-content">
                            <Drawer.Title className="drawer-title">Hozirgi sessiya</Drawer.Title>
                            <div className="drawer-body">
                                <div style={{display:"flex",justifyContent:"space-between"}}>
                                  <h1>stol:</h1>
                                  <h1>{itm.name}</h1>
                                </div> 
                                <div style={{display:"flex",justifyContent:"space-between"}}>
                                  <h2>boshlanish vaqti:</h2>
                                  <h2>{itm.startTime}</h2>
                                </div>
                                <div style={{display:"flex",justifyContent:"space-between"}}>
                                  <h2>o'tgan vaqt:</h2>
                                  <h2>{`${itm.hour2}:${itm.min2}:${itm.sek2}`}</h2>
                                </div>
                                <div style={{display:"flex",justifyContent:"space-between"}}>
                                  <h2>narxi:</h2>
                                  <h2>{itm.price} so'm</h2>
                                </div>
                                <div style={{display:"flex",justifyContent:"space-between"}}>
                                  <h2>o'yin puli:</h2>
                                  <h2>{gamePrice} so'm</h2>
                                </div>

                                {tableBarPrice !== 0 && (
                                  <>
                                    <hr />
                                    {itm.bar &&
                                      itm.bar?.map((itm:any)=>{
                                        if(itm.quantity > 0){
                                          return <div style={{display:"flex",justifyContent:"space-between"}} key={itm.id}><h2>{itm.name}</h2><h2>{itm.quantity}</h2></div>
                                        }
                                      })
                                    }
                                    <div style={{display:"flex",justifyContent:"space-between"}}>
                                      <h2>bar puli:</h2>
                                      <h2>{tableBarPrice} so'm</h2>
                                    </div>
                                  </>
                                )}
                                <hr />
                                <div style={{display:"flex",justifyContent:"space-between"}}>
                                  <h1>jami:</h1>
                                  <h1>{tableBarPrice + gamePrice} so'm</h1>
                                </div>
                                <Drawer.Close onClick={() => stop(itm.id)} className="session-stop-button">Sessiyani to'xtatish</Drawer.Close>
                            </div>
                          </Drawer.Content>
                        </Drawer.Portal>
                      </Drawer.Root>

                        <Drawer.Root>
                          <Drawer.Trigger asChild>
                            <button className="bar-button">Bar</button>
                          </Drawer.Trigger>
                          <Drawer.Portal>
                            <Drawer.Overlay className="drawer-overlay" />
                            <Drawer.Content className="bar-drawer-content">
                              <div className="bar-drawer-panel" onPointerDown={(event) => event.stopPropagation()}>
                                <div className="bar-drawer-inner">
                                  <Drawer.Title className="bar-drawer-title">Bar</Drawer.Title>
                                  {
                                    itm.bar?.map((itm2:any) => {
                                      return (
                                        <div className="bar-menu-row" key={itm2.id}>
                                          <span className="bar-menu-name">{itm2.name}</span>
                                          <div className="bar-quantity">
                                            <button onClick={() => plus(itm.id,itm2.id)} className="quantity-button" type="button">+</button>
                                            <span className="quantity-value">{itm2.quantity}</span>
                                            <button onClick={() => minus(itm.id,itm2.id)} className="quantity-button" disabled={itm2.quantity === 0} type="button">-</button>
                                          </div>
                                        </div>
                                      );
                                    })
                                  }
                                </div>
                              </div>
                            </Drawer.Content>
                          </Drawer.Portal>
                        </Drawer.Root>
                      </div>
                    )
                  }
              </div>
            );
          })
        }
        </div>
      </div>
    </div>
  );
};

type StatCardProps = {
  color: "blue" | "green" | "red" | "gold";
  label: string;
  value: number | string;
};

function StatCard({ color, label, value }: StatCardProps) {
  return (
    <div className={`stat-card ${color}`}>
      <p>{label}</p>
      <strong>{value}</strong>
    </div>
  );
}

export default Dashboard;
