
import React, { useState } from 'react';

interface JsonViewerProps {
  data: object;
  isRoot?: boolean;
}

const JsonViewer: React.FC<JsonViewerProps> = ({ data, isRoot = true }) => {
  if (data === null || typeof data !== 'object') {
    return <span className="text-red-400">Invalid data</span>;
  }

  return (
    <div className={`font-mono text-sm ${isRoot ? '' : 'pl-4 border-l border-gray-700'}`}>
      {Object.entries(data).map(([key, value]) => (
        <JsonObjectNode key={key} nodeKey={key} value={value} />
      ))}
    </div>
  );
};

interface JsonObjectNodeProps {
    nodeKey: string;
    value: any;
}

const JsonObjectNode: React.FC<JsonObjectNodeProps> = ({ nodeKey, value }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const isObject = value !== null && typeof value === 'object';
  const isArray = Array.isArray(value);
  const itemCount = isArray ? value.length : (isObject ? Object.keys(value).length : 0);

  const toggleCollapse = () => {
    if(isObject) setIsCollapsed(!isCollapsed);
  }

  const renderValue = () => {
    if (isCollapsed) return null;
    if (isArray) {
        return <div className="pl-4 border-l border-gray-700">{value.map((item, index) => <JsonObjectNode key={index} nodeKey={`${index}`} value={item} />)}</div>
    }
    if (isObject) {
        return <JsonViewer data={value} isRoot={false} />;
    }
    if (typeof value === 'string') {
        return <span className="text-green-400">"{value}"</span>;
    }
    if (typeof value === 'number') {
        return <span className="text-cyan-400">{value}</span>;
    }
    if (typeof value === 'boolean') {
        return <span className="text-purple-400">{value ? 'true' : 'false'}</span>;
    }
    if (value === null) {
        return <span className="text-gray-500">null</span>;
    }
    return <span>{String(value)}</span>
  };

  return (
    <div className="py-1">
      <div onClick={toggleCollapse} className={`flex items-start ${isObject ? 'cursor-pointer' : ''}`}>
         <span className="text-blue-400 select-none">"{nodeKey}":</span>
         {isObject && (
            <span className="text-gray-500 ml-2 select-none">
              {isArray ? '[' : '{'}
              {isCollapsed && `... ${itemCount} items ...`}
              {isCollapsed && (isArray ? ']' : '}')}
            </span>
         )}
        {!isObject && <span className="ml-2">{renderValue()}</span>}
      </div>
      {!isCollapsed && isObject && <div className="ml-2">{renderValue()}</div>}
      {!isCollapsed && isObject && <span className="text-gray-500 select-none">{isArray ? ']' : '}'}</span>}
    </div>
  );
};

export default JsonViewer;
