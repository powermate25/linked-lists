import { Node, LinkedList, clog } from "./linked-lists.js";

const list = new LinkedList()

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

clog(list.toString() )