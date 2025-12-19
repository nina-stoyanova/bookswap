import { useUIStore } from "./shared/store/useUiStore";

function App() {
  const { openRequestModal, closeRequestModal, isRequestModalOpen } =
    useUIStore();

  return (
    <div className="p-4 space-x-2">
      <button onClick={() => openRequestModal("listing_1")}>
        Open Request
      </button>

      <button onClick={closeRequestModal}>Close Request</button>

      <button>Hi</button>

      {isRequestModalOpen && <p>Request modal is open</p>}
    </div>
  );
}

export default App;
