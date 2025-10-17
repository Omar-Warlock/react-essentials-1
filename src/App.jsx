import Header from "./components/Header/Header";
import CoreConcept from "./components/CoreConcept";
import TabButton from "./components/TabButton";
import { CORE_CONCEPTS, EXAMPLES } from "./data";

import { useState } from "react";
import { jsx } from "react/jsx-runtime";
function App() {
  const changeContent = function (value) {
    console.log("content changed to " + value);
  };
  const [tabContent, setTabContent] = useState("");
  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((concept) => (
              <CoreConcept
                title={concept.title}
                description={concept.description}
                image={concept.image}
              />
            ))}
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton
              isSelected={tabContent.title === "Components"}
              onSelect={() => setTabContent(EXAMPLES.components)}
            >
              Components
            </TabButton>
            <TabButton
              isSelected={tabContent.title === "JSX"}
              onSelect={() => setTabContent(EXAMPLES.jsx)}
            >
              JSX
            </TabButton>
            <TabButton
              isSelected={tabContent.title === "Props"}
              onSelect={() => setTabContent(EXAMPLES.props)}
            >
              Props
            </TabButton>
            <TabButton
              isSelected={tabContent.title === "State"}
              onSelect={() => setTabContent(EXAMPLES.state)}
            >
              State
            </TabButton>
          </menu>
          {tabContent ? (
            <div className="tab-content">
              <h3>{tabContent.title}</h3>
              <p>{tabContent.description}</p>
              <pre>
                <code>{tabContent.code}</code>
              </pre>
            </div>
          ) : (
            <p>Please select a topic.</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
