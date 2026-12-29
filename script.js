const articleSection = document.getElementById("article");
const articleChildren = [...articleSection.children];
// console.log(articleChildren);

articleChildren.forEach((child) => {
    // console.log(child);
    child.style.padding = '0 2rem'
});

const lastchild = articleChildren[2]

console.log(lastchild);
lastchild.style.paddingBottom = '2rem';
