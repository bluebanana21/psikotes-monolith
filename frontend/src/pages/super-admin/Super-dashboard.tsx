import ChartWrapper from "@/components/chartwrapper";
import { motion } from "framer-motion";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useState, useRef } from "react";

interface responseType {
  success: string;
  message: string;
  data: [any];
}

const SuperDashboard = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [scoresResponse, setScoresResponse] = useState<responseType>();
  const [kostickCount, setKostickCount] = useState<any>();
  const [CIFTCount, setCIFTCount] = useState<any>();
  const [DSCount, setDSCOunt] = useState<any>();
  const [DICount, setDICount] = useState<any>();
  const [TDCount, setTDCount] = useState<any>();
  const wsRef = useRef<WebSocket | null>(null)


  useEffect(() => {
    setBreadcrumbs([
      { label: "Dashboard", path: "/super-admin/super-dashboard" }
    ]);

    fetch(`http://localhost:3005/api/get-user-scores`).then((res) => res.json()).then((data) => { setScoresResponse(data) }).catch(error => console.error(`error fetching clients ${error}`));


    fetch("http://localhost:3005/api/get-CIFT-count").then((res) => res.json()).then((data) => { setCIFTCount(data) }).catch(error => console.error(`error fetching clients ${error}`));

    fetch("http://localhost:3005/api/get-kostick-count").then((res) => res.json()).then((data) => { setKostickCount(data) }).catch(error => console.error(`error fetching clients ${error}`));

    fetch("http://localhost:3005/api/get-total-keterangan/Disarankan").then((res) => res.json()).then((data) => { setDSCOunt(data) }).catch(error => console.error(`error fetching clients ${error}`));

    fetch("http://localhost:3005/api/get-total-keterangan/Dipertimbangkan").then((res) => res.json()).then((data) => { setDICount(data) }).catch(error => console.error(`error fetching clients ${error}`));

    fetch("http://localhost:3005/api/get-total-keterangan/Tidak disarankan").then((res) => res.json()).then((data) => { setTDCount(data) }).catch(error => console.error(`error fetching clients ${error}`));

    const ws = new WebSocket("ws:localhost:3005");
    wsRef.current = ws

    ws.onopen = () => {
      console.log("WebSocket connected");
      ws.send(JSON.stringify({ type: 'GET_INITIAL_DATA' }))
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case 'KET_COUNT':
            if (data.payload.DI) {
              setDICount(data.payload.DI)
            } else if (data.payload.DS) {
              setDSCOunt(data.payload.DS)
            } else if (data.payload.TD) {
              setTDCount(data.payload.TD)
            }
            break
          case 'USER_SCORES':
            setScoresResponse(data.payload)
            break;
          case 'CIFT_COUNT':
            setCIFTCount(data.payload)
            break;
          case 'KOSTICK_COUNT':
            setKostickCount(data.payload)
            break;
          case 'INITIAL_DATA':
            setScoresResponse(data.payload.userScores);
            setCIFTCount(data.payload.ciftCount);
            setKostickCount(data.payload.kostickcount);
            setDSCOunt(data.payload.DSCount);
            setDICount(data.payload.DICount);
            setTDCount(data.payload.TDCount);
            break;
          default:
            console.log(`Unkown message type: ${data.type}`)
            break;
        }
      } catch (error) {
        console.error(`error parsing websocket message: ${error}`)
      }
    };

    ws.onerror = (error) => {
      console.error(`WebSocket error: ${error}`);
    }

    ws.onclose = () => {
      console.log('websocket disconnected')
    }

    return () => {
      if (wsRef.current) {
        wsRef.current.close()
      }
    }

  }, [setBreadcrumbs]);

  return (
    <div className="h-full flex flex-col gap-5 z-30 p-1">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <motion.div
        layout
        className="flex gap-6"
        transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
      >
        {
          <motion.div
            layout
            key={1}
            className="card card-border flex-1 bg-base-100 h-32"
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="card-body">
              <h2 className="card-title">Total User Disarankan</h2>
              <p>{DSCount?.count["COUNT(*)"]}</p>
            </div>
          </motion.div>
        }
        {
          <motion.div
            layout
            key={2}
            className="card card-border flex-1 bg-base-100 h-32"
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="card-body">
              <h2 className="card-title">Total User Dipertimbangkan</h2>
              <p>{DICount?.count["COUNT(*)"]}</p>
            </div>
          </motion.div>
        }

        {
          <motion.div
            layout
            key={3}
            className="card card-border flex-1 bg-base-100 h-32"
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="card-body">
              <h2 className="card-title">Total User Tidak disarankan</h2>
              <p>{TDCount?.count["COUNT(*)"]}</p>
            </div>
          </motion.div>
        }


        {
          <motion.div
            layout
            key={6}
            className="card card-border flex-1 bg-base-100 h-32"
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="card-body">
              <h2 className="card-title">Total CIFT finished</h2>
              <p>{CIFTCount?.count["COUNT(*)"]}</p>
            </div>
          </motion.div>
        }
        {
          <motion.div
            layout
            key={7}
            className="card card-border flex-1 bg-base-100 h-32"
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="card-body">
              <h2 className="card-title">Total kostick finished</h2>
              <p>{kostickCount?.count["COUNT(*)"]}</p>
            </div>
          </motion.div>
        }
      </motion.div>

      <motion.div
        layout
        className="h-full flex gap-6"
        transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
      >
        <motion.div
          layout
          className="card card-border bg-base-100 w-1/2 overflow-hidden"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="card-body">
            <ChartWrapper />
          </div>
        </motion.div>
        <motion.div
          layout
          className="card card-border bg-base-100 flex-[2] overflow-hidden"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="card-body overflow-x-auto">
            <div className="overflow-x-auto">
              <table className="table">
                {/* head */}
                <thead>
                  <tr>
                    <th></th>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  {scoresResponse?.data.map((scores: any) => (
                    <tr>
                      <td>{scores.id}</td>
                      <td>{scores.name}</td>
                      <td>{scores.G !== null && scores.resultId !== null ? 'Done' : 'in progress'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SuperDashboard;
