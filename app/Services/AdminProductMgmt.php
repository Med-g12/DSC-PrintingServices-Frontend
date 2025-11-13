<?php

namespace app\Services;

use App\Interfaces\ProductManagementInterface;
use App\Interfaces\ProductViewerInterface;

class AdminProductMgmt implements ProductManagementInterface, ProductViewerInterface
{

    public function addProduct(array $data)
    {
        // Dire i-implement and sa pag add ug products bro. 
        // Dapat naay image upload bro pero ang filepath lang ang ma save
        // Ma studyhan nimo na siya sa STORAGE part sa laravel docu
    

    }
    public function updateProduct(int $id, array $data)
    {
        // Then dre and update bro
        // dapat pati ang image ma update kung sakaling mag update ang admin

    }
    public function deleteProduct(int $id)
    {
        //delete

    }
    public function getAllproducts()
    {
        // Get all products dre, dali rani.
    }
    public function viewProductDetails(int $id)
    {
        // Same ra sa getAllproducts, need ra nimo dre mag specify ug id para ma fetch specific product
    }

    // NOTE: 
    // Naa sa coNTROLL
}