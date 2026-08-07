// export function crel(tag, className, textcontent) {✅
// function crel(tag, className, textContent, attributeName, attributeValue) {
function crel(tag, className, textContent, attr = {}) {
  const el = document.createElement(tag);
  if (className) el.classList.add(className);
  //   if (textContent) el.textContent = textContent;
  if (textContent) el.innerHTML = textContent;
  //   ✅  works for single attribute
  //   if (attributeName && attributeValue) {
  //     💠SYNTAX💠: element.setAttribute(name,value)
  //     el.setAttribute(attributeName, attributeValue);
  //   }
  if (attr) {
    for (const key in attr) {
      el.setAttribute(key, attr[key]);
    }
  }

  return el;
}

// function apnd(container, childToAppend) {
//   return container.append(childToAppend);
// } // for multimple appends:

function apnd(container, ...children) {
  container.append(...children);
  return container;
  // Returning container enables chaining!
}

export { crel, apnd };

// default export:
// export default function crel(){};
