import { addDoc, collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../1234";

const Stol = () => {
  const [tables, setTables] = useState<any[]>([]);
  const [bar, setBar] = useState<any[]>([]);
  const [TName, setTName] = useState("");
  const [TPrice, setTPrice] = useState("");
  const [BName, setBName] = useState("");
  const [BPrice, setBPrice] = useState("");
  const getCol1 = collection(db, "stollar");
  const getCol2 = collection(db, "bar");

  useEffect(() => {
    getTables();
    getBar();
  }, []);

  function getTables() {
    getDocs(getCol1).then((res) => {
      const a = res.docs.map((itm) => {
        return { ...itm.data(), id: itm.id};
      });
      setTables(a);
    });
  }

  function getBar() {
    getDocs(getCol2).then((res) => {
      const a = res.docs.map((itm) => {
        return { ...itm.data(), id: itm.id};
      });
      setBar(a);
    });
  }

  function addTable() {
    addDoc(getCol1, {name: TName,price: Number(TPrice),isAvailable: true}
    ).then(() => {
      setTName("");
      setTPrice("");
      getTables();
    });
  }

  function addBarItem() {
    addDoc(getCol2, {name: BName,price: Number(BPrice)}
    ).then(() => {
      setBName("");
      setBPrice("");
      getBar();
    });
  }

  return (
    <div className="stol-page">
      <div className="topbar">
        <div>
          <h1>Stol va bar mahsulotlarini boshqarish</h1>
        </div>
      </div>

      <div className="manage-grid">
        <div className="manage-card">
          <div className="manage-card-head">
            <div>
              <h2>Stol qo'shish</h2>
            </div>
          </div>

          <label className="field">
            <span>Stol nomi</span>
            <input value={TName} onChange={(e) => setTName(e.target.value)} placeholder="Stol nomi" type="text" />
          </label>

          <label className="field">
            <span>Narxi</span>
            <input value={TPrice} onChange={(e) => setTPrice(e.target.value)} placeholder="Narxi" type="number" />
          </label>

          <button className="manage-button green" onClick={addTable}>Qo'shish</button>
        </div>

        <div className="manage-card">
          <div className="manage-card-head">
            <div>
              <h2>Bar mahsuloti</h2>
            </div>
          </div>

          <label className="field">
            <span>Mahsulot nomi</span>
            <input value={BName} onChange={(e) => setBName(e.target.value)} placeholder="Mahsulot nomi" type="text" />
          </label>

          <label className="field">
            <span>Narxi</span>
            <input value={BPrice} onChange={(e) => setBPrice(e.target.value)} placeholder="Narxi" type="number" />
          </label>

          <button className="manage-button gold" onClick={addBarItem}>Qo'shish</button>
        </div>
      </div>

      <div className="manage-list-grid">
        <div className="manage-list">
          <div className="manage-list-head">
            <h2>Mavjud stollar</h2>
            <span>{tables.length}</span>
          </div>

        {
          tables.map((itm) => (
            <div className="manage-row" key={itm.id}>
              <div>
                <strong>{itm.name}</strong>
                <span>{itm.price} so'm</span>
              </div>

              <span className={itm.isAvailable ? "status-badge free" : "status-badge busy"}>
                {itm.isAvailable ? "BO'SH" : "BAND"}
              </span>
            </div>
          ))
        }
        </div>

        <div className="manage-list">
          <div className="manage-list-head">
            <h2>Bar ro'yxati</h2>
            <span>{bar.length}</span>
          </div>

        {
          bar.map((itm) => (
            <div className="manage-row" key={itm.id}>
              <div>
                <strong>{itm.name}</strong>
                <span>{itm.price} so'm</span>
              </div>
            </div>
          ))
        }
        </div>
      </div>
    </div>
  );
};

export default Stol