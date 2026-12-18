var hasPathSum = function(root, targetSum) {
    if(root===null){
        return false;
    }
    let queue=[];
    queue.push({node:root,sum:targetSum});
    while(queue.length>0){
        let curr=queue.shift();
        if(curr.node.left===null && curr.node.right===null && curr.node.val===curr.sum){
            return true;
        }
        if(curr.node.left !== null){
            queue.push({node:curr.node.left,sum:curr.sum-curr.node.val})
        }
        if(curr.node.right !==null){
            queue.push({node:curr.node.right, sum:curr.sum-curr.node.val})
        }
    }
    return false;
};