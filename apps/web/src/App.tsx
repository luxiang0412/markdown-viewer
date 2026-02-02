import { Header } from './components/Layout/Header';
import { SplitPane } from './components/Layout/SplitPane';
import { MonacoEditor } from './components/Editor/MonacoEditor';
import { PreviewPane } from './components/Preview/PreviewPane';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <SplitPane
          left={<MonacoEditor />}
          right={<PreviewPane />}
        />
      </main>
    </div>
  );
}

export default App;
