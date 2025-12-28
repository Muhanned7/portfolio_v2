class Node{
    constructor(val){
        this.val = val
    }


}


class Knight{
    constructor(node){ 
        this.node = new Node(node)
    }
    add_children(){
        console.log(this.node.val)
        const arr = [[1,2], [-1,2], [2,1],[-2,1],[-2,-1],[-1,-2]]
        let children = []
        for(let [dx,dy] of arr){
            let NewX = this.node.val[0]+dx 
            let NewY = this.node.val[1]+dy
            if(NewX>=0 && NewY>=0 && NewX<=7 && NewY<=7){
                children.push([NewX,NewY])
            }
            else{
                children.push(null)
            }
        }
        this.node.children = children
    }
    shortest_dist(target){
        let visited = new Set()
        let parent = new Map()
    }
}



let test = new Knight([3,3])
test.add_children()
console.log(test.node.children)

