import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { oneDark } from '@codemirror/theme-one-dark';

const CodeEditor = ({ code, language, onChange }) => {
  const getLanguageExtension = () => {
    switch (language) {
      case 'python':
        return [python()];
      case 'java':
        return [java()];
      case 'javascript':
      case 'typescript':
      default:
        return [javascript()];
    }
  };

  return (
    <div className="code-editor">
      <CodeMirror
        value={code}
        height="500px"
        theme={oneDark}
        extensions={getLanguageExtension()}
        onChange={(value) => onChange(value)}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightSpecialChars: true,
          foldGutter: true,
          drawSelection: true,
          dropCursor: true,
          allowMultipleSelections: true,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          rectangularSelection: true,
          highlightActiveLine: true,
          highlightSelectionMatches: true,
        }}
      />
    </div>
  );
};

export default CodeEditor;
