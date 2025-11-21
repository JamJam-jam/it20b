arr = [4,2,3];
arr = [];

function arrayTraverse(array){

    output = "";
    for(i=0 ; i<arr.length; i++) {
        output += arr[i] + "";
    }
    console.log(output);
}

arrayTraverse(arr1);
arrayTraverse(arr2);
arrayTraverse(arr3);